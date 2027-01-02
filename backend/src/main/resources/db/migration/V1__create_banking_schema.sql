CREATE TABLE app_user (
    id UUID PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    display_name VARCHAR(80) NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(16) NOT NULL CHECK (role IN ('CUSTOMER', 'DEMO')),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bank_account (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    name VARCHAR(60) NOT NULL,
    masked_number VARCHAR(20) NOT NULL,
    kind VARCHAR(16) NOT NULL CHECK (kind IN ('CHECKING', 'SAVINGS')),
    balance NUMERIC(19, 2) NOT NULL CHECK (balance >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, kind)
);

CREATE TABLE beneficiary (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    name VARCHAR(80) NOT NULL,
    bank_name VARCHAR(80) NOT NULL,
    account_alias VARCHAR(80) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bank_transaction (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    account_id UUID NOT NULL REFERENCES bank_account(id) ON DELETE CASCADE,
    kind VARCHAR(20) NOT NULL CHECK (kind IN ('DEPOSIT', 'TRANSFER', 'PAYMENT', 'TOP_UP')),
    direction VARCHAR(8) NOT NULL CHECK (direction IN ('CREDIT', 'DEBIT')),
    amount NUMERIC(19, 2) NOT NULL CHECK (amount > 0),
    currency CHAR(3) NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
    description VARCHAR(160) NOT NULL,
    reference_id UUID,
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bank_notification (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    message VARCHAR(240) NOT NULL,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX bank_account_user_idx ON bank_account(user_id);
CREATE INDEX beneficiary_user_idx ON beneficiary(user_id);
CREATE INDEX bank_transaction_user_date_idx ON bank_transaction(user_id, occurred_at DESC);
CREATE INDEX bank_transaction_account_date_idx ON bank_transaction(account_id, occurred_at DESC);
CREATE INDEX bank_notification_user_date_idx ON bank_notification(user_id, created_at DESC);
