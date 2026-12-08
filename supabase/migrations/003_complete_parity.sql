-- Migration: 003_complete_parity.sql
-- Adds Courier Shipments table and default Courier / Site Settings / Admin Profile entries

CREATE TABLE IF NOT EXISTS courier_shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  order_number TEXT NOT NULL,
  provider TEXT NOT NULL CHECK (provider IN ('steadfast', 'pathao', 'redx')),
  consignment_id TEXT NOT NULL,
  recipient_name TEXT NOT NULL,
  recipient_phone TEXT NOT NULL,
  recipient_address TEXT NOT NULL,
  cod_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'in_review',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE courier_shipments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin full access courier shipments" ON courier_shipments FOR ALL TO authenticated USING (true) WITH CHECK (true);

INSERT INTO site_settings (key, value) VALUES
  ('courier_config', '{
    "steadfast": { "enabled": true, "apiKey": "", "secretKey": "" },
    "pathao": { "enabled": true, "clientId": "", "clientSecret": "", "username": "", "password": "", "storeId": "" },
    "redx": { "enabled": false, "apiToken": "" }
  }'::jsonb),
  ('branding_assets', '{
    "logoUrl": "/logo.png",
    "faviconUrl": "/logo.png",
    "showTagline": true,
    "brandingStyle": "logo"
  }'::jsonb)
ON CONFLICT (key) DO NOTHING;
