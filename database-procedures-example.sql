-- ============================================================
-- EJEMPLOS DE PROCEDIMIENTOS ALMACENADOS Y TRIGGERS
-- para Transport Service Manager
-- ============================================================
-- Estos son ejemplos de referencia. Ajusta según tu esquema real.

-- ------------------------------------------------------------
-- 1. PROCEDIMIENTO: registrar_servicio
-- ------------------------------------------------------------
-- Este procedimiento registra un nuevo servicio en la tabla servicio
-- El trigger trg_calcular_valores_servicio se encargará de calcular valor_total

CREATE OR REPLACE PROCEDURE registrar_servicio(
  p_direccion_origen VARCHAR(200),
  p_direccion_destino VARCHAR(200),
  p_fecha_hora TIMESTAMP,
  p_valor_base DECIMAL(10,2),
  p_id_cliente INT,
  p_id_conductor INT,
  p_id_vehiculo INT,
  p_id_categoria INT,
  p_id_tipo_servicio INT,
  p_id_medio_pago INT
)
LANGUAGE plpgsql
AS $$
BEGIN
  -- Insertar el nuevo servicio
  INSERT INTO servicio (
    direccion_origen,
    direccion_destino,
    fecha_hora,
    valor_base,
    id_cliente,
    id_conductor,
    id_vehiculo,
    id_categoria,
    id_tipo_servicio,
    id_medio_pago
  ) VALUES (
    p_direccion_origen,
    p_direccion_destino,
    p_fecha_hora,
    p_valor_base,
    p_id_cliente,
    p_id_conductor,
    p_id_vehiculo,
    p_id_categoria,
    p_id_tipo_servicio,
    p_id_medio_pago
  );

  -- El trigger se encargará de calcular valor_total automáticamente
END;
$$;

-- ------------------------------------------------------------
-- 2. TRIGGER: trg_calcular_valores_servicio
-- ------------------------------------------------------------
-- Este trigger calcula automáticamente el valor_total cuando se inserta
-- o actualiza un servicio

CREATE OR REPLACE FUNCTION calcular_valores_servicio()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
  v_tarifa_adicional DECIMAL(10,2);
BEGIN
  -- Validar que valor_base sea mayor a cero
  IF NEW.valor_base <= 0 THEN
    RAISE EXCEPTION 'El valor base debe ser mayor a cero';
  END IF;

  -- Obtener la tarifa adicional de la categoria
  SELECT tarifa_adicional INTO v_tarifa_adicional
  FROM categoria_servicio
  WHERE id_categoria = NEW.id_categoria;

  -- Calcular el valor total
  NEW.valor_total := NEW.valor_base + v_tarifa_adicional;

  RETURN NEW;
END;
$$;

-- Crear el trigger
DROP TRIGGER IF EXISTS trg_calcular_valores_servicio ON servicio;

CREATE TRIGGER trg_calcular_valores_servicio
BEFORE INSERT OR UPDATE ON servicio
FOR EACH ROW
EXECUTE FUNCTION calcular_valores_servicio();

-- ------------------------------------------------------------
-- 3. PROCEDIMIENTO: actualizar_tarifa_categoria
-- ------------------------------------------------------------
-- Este procedimiento actualiza la tarifa adicional de una categoria
-- y recalcula los valores_total de todos los servicios que usen esa categoria

CREATE OR REPLACE PROCEDURE actualizar_tarifa_categoria(
  p_id_categoria INT,
  p_nueva_tarifa DECIMAL(10,2)
)
LANGUAGE plpgsql
AS $$
BEGIN
  -- Actualizar la tarifa en la tabla categoria_servicio
  UPDATE categoria_servicio
  SET tarifa_adicional = p_nueva_tarifa
  WHERE id_categoria = p_id_categoria;

  -- Recalcular valor_total de todos los servicios con esta categoria
  UPDATE servicio
  SET valor_total = valor_base + p_nueva_tarifa
  WHERE id_categoria = p_id_categoria;
END;
$$;

-- ------------------------------------------------------------
-- 4. VISTAS PARA REPORTES
-- ------------------------------------------------------------

-- Vista: valores por tipo de servicio y categoria
CREATE OR REPLACE VIEW vista_valores_servicios AS
SELECT
  ts.nombre AS tipo_servicio,
  cs.nombre AS categoria,
  COUNT(s.id_servicio) AS total_servicios,
  SUM(s.valor_total) AS valor_total
FROM servicio s
INNER JOIN tipo_servicio ts ON s.id_tipo_servicio = ts.id_tipo_servicio
INNER JOIN categoria_servicio cs ON s.id_categoria = cs.id_categoria
GROUP BY ts.nombre, cs.nombre;

-- Vista: servicios por mes y tipo
CREATE OR REPLACE VIEW vista_servicios_por_mes AS
SELECT
  EXTRACT(YEAR FROM fecha_hora) AS anio,
  EXTRACT(MONTH FROM fecha_hora) AS mes,
  ts.nombre AS tipo_servicio,
  COUNT(s.id_servicio) AS total_servicios
FROM servicio s
INNER JOIN tipo_servicio ts ON s.id_tipo_servicio = ts.id_tipo_servicio
GROUP BY anio, mes, ts.nombre;

-- Vista: clientes con mas servicios
CREATE OR REPLACE VIEW vista_clientes_servicios AS
SELECT
  c.id_cliente,
  c.nombre,
  c.apellido,
  COUNT(s.id_servicio) AS total_servicios
FROM cliente c
LEFT JOIN servicio s ON c.id_cliente = s.id_cliente
GROUP BY c.id_cliente, c.nombre, c.apellido
HAVING COUNT(s.id_servicio) > 0;

-- Vista: valores por medio de pago
CREATE OR REPLACE VIEW vista_valores_por_pago AS
SELECT
  mp.nombre AS medio_pago,
  COUNT(s.id_servicio) AS total_servicios,
  SUM(s.valor_total) AS total_facturado
FROM servicio s
INNER JOIN medio_pago mp ON s.id_medio_pago = mp.id_medio_pago
GROUP BY mp.nombre;

-- ============================================================
-- NOTA:
-- Asegúrate de que tu esquema de tablas coincida con estos
-- procedimientos y vistas. Ajusta los nombres de columnas
-- y tipos de datos según sea necesario.
-- ============================================================
