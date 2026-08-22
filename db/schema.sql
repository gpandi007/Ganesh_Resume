-- Foundational PostgreSQL schema for Admin Console

-- A1.3 Flexible Configurations
CREATE TABLE ui_configurations (
    id SERIAL PRIMARY KEY,
    config_key VARCHAR(255) UNIQUE NOT NULL,
    config_value JSONB NOT NULL,
    description TEXT
);

-- E5 / C3.10 Geography Master
CREATE TABLE regions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    parent_region_id INT REFERENCES regions(id) -- Supports Core Market -> Country hierarchy
);

CREATE TABLE countries (
    id SERIAL PRIMARY KEY,
    region_id INT REFERENCES regions(id),
    name VARCHAR(255) NOT NULL,
    payer_channels VARCHAR[] -- e.g., {'private', 'public', 'out_of_pocket'} (E5.0)
);

-- Master tables (A1.4, A1.5)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE fx_rates (
    id SERIAL PRIMARY KEY,
    currency_from VARCHAR(3) NOT NULL,
    currency_to VARCHAR(3) NOT NULL,
    rate DECIMAL(15, 6) NOT NULL,
    effective_date DATE NOT NULL
);

CREATE TABLE packs (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- B2 Takeda Brands & Molecules
CREATE TABLE molecules (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE indications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE brands (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    molecule_id INT REFERENCES molecules(id),
    is_takeda_product BOOLEAN DEFAULT TRUE,
    additional_details JSONB -- A1.1 Other explanatory comments
);

-- B2.6 & B2.7 Indication Mapping
CREATE TABLE molecule_indications (
    molecule_id INT REFERENCES molecules(id) ON DELETE CASCADE,
    indication_id INT REFERENCES indications(id) ON DELETE CASCADE,
    PRIMARY KEY (molecule_id, indication_id)
);

CREATE TABLE brand_indications (
    brand_id INT REFERENCES brands(id) ON DELETE CASCADE,
    indication_id INT REFERENCES indications(id) ON DELETE CASCADE,
    is_override BOOLEAN DEFAULT FALSE,
    PRIMARY KEY (brand_id, indication_id)
);

-- C3 Competition
CREATE TABLE brand_competitors (
    takeda_brand_id INT REFERENCES brands(id) ON DELETE CASCADE,
    competitor_brand_id INT REFERENCES brands(id) ON DELETE CASCADE,
    competitor_type_term VARCHAR(255), -- C3.14 Configurable classification terminology
    PRIMARY KEY (takeda_brand_id, competitor_brand_id)
);

-- C3.7, C3.11 Market specific nuances
CREATE TABLE brand_competitor_markets (
    takeda_brand_id INT REFERENCES brands(id) ON DELETE CASCADE,
    competitor_brand_id INT REFERENCES brands(id) ON DELETE CASCADE,
    country_id INT REFERENCES countries(id) ON DELETE CASCADE,
    is_key_competitor BOOLEAN DEFAULT FALSE,
    is_applicable BOOLEAN DEFAULT TRUE,
    PRIMARY KEY (takeda_brand_id, competitor_brand_id, country_id)
);

-- D4 Dosing
CREATE TABLE dosing_configurations (
    id SERIAL PRIMARY KEY,
    country_id INT REFERENCES countries(id) NOT NULL,
    indication_id INT REFERENCES indications(id) NOT NULL,
    pack_id INT REFERENCES packs(id) NOT NULL,

    wastage_considered BOOLEAN NOT NULL DEFAULT FALSE,

    -- Using JSONB to accommodate flexible fields and "Other" comments (A1.1)
    treatment_context JSONB, -- Line of Therapy, Mono/Combo, Combo Partner, Other
    treatment_phase JSONB, -- Loading/Induction, Maintenance, Titration, Other
    dosing_schedule JSONB, -- Treatment Frequency, Cycle Length, Treatment Duration, Other
    dose_determination JSONB, -- Fixed, Weight, BSA, Age, Other
    dose_modifier JSONB, -- Toxicity-Based, Other

    regulatory_label VARCHAR(255),
    source_description TEXT,
    source_link VARCHAR(255),

    UNIQUE(country_id, indication_id, pack_id)
);
