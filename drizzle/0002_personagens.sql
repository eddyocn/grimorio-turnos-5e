CREATE TABLE IF NOT EXISTS personagens (
  dono TEXT NOT NULL,
  id TEXT NOT NULL,
  revisao TEXT NOT NULL,
  dados TEXT NOT NULL,
  PRIMARY KEY (dono, id)
);
