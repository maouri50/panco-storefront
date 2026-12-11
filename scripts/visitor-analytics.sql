-- Additive/idempotent visitor analytics tables. Store masked IPs only and
-- daily HMAC identifiers; no raw IP address or user-agent is persisted.
CREATE TABLE IF NOT EXISTS visitor_analytics_daily (
  dailyFingerprint CHAR(64) NOT NULL,
  visitDate DATE NOT NULL,
  firstSeen DATETIME(3) NOT NULL,
  lastSeen DATETIME(3) NOT NULL,
  visits INT UNSIGNED NOT NULL DEFAULT 1,
  pageViews INT UNSIGNED NOT NULL DEFAULT 1,
  lastPath VARCHAR(256) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country CHAR(2) NOT NULL,
  maskedIp VARCHAR(64) NOT NULL,
  device VARCHAR(16) NOT NULL,
  PRIMARY KEY (dailyFingerprint),
  KEY visitor_analytics_date_seen (visitDate, lastSeen),
  KEY visitor_analytics_last_seen (lastSeen),
  KEY visitor_analytics_city_date (visitDate, country, city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Separate aggregate ensures page rankings count all accepted pageviews,
-- not merely the last path observed for each daily visitor.
CREATE TABLE IF NOT EXISTS visitor_analytics_pages (
  visitDate DATE NOT NULL,
  path VARCHAR(256) NOT NULL,
  pageViews INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (visitDate, path)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
