CREATE OR REPLACE FUNCTION get_top_products_for_vendor(
  vendor_uuid uuid,
  time_range text
)
RETURNS TABLE (
  product_id uuid,
  name text,
  price numeric,
  image_url text,
  total_quantity bigint
) AS $$
DECLARE
  start_date timestamptz;
BEGIN
  -- Determine the start date based on the time_range parameter
  start_date := CASE
    WHEN time_range = 'today' THEN now() - interval '1 day'
    WHEN time_range = 'week' THEN now() - interval '7 days'
    WHEN time_range = 'month' THEN now() - interval '1 month'
    WHEN time_range = 'year' THEN now() - interval '1 year'
    ELSE now() - interval '7 days' -- Default to week
  END;

  RETURN QUERY
  SELECT
    p.id as product_id,
    p.name,
    p.price,
    p.image_url,
    COALESCE(sum(oi.quantity), 0) AS total_quantity
  FROM
    products p
  LEFT JOIN order_items oi ON p.id = oi.product_id
  LEFT JOIN orders o ON oi.order_id = o.id AND o.created_at >= start_date
  WHERE
    p.vendor_id = vendor_uuid
  GROUP BY
    p.id, p.name, p.price, p.image_url
  ORDER BY
    total_quantity DESC
  LIMIT 5;
END;
$$ LANGUAGE plpgsql;
