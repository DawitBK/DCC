-- The list of networks lives in one place in the code (the registry in @dcc/contracts). The database no longer repeats it: it only checks that the value
-- is shaped like a network name, so a new network needs no migration. The application refuses a name the registry does not know.
alter table social_accounts drop constraint if exists social_accounts_platform_check;
alter table social_accounts
  add constraint social_accounts_platform_check
  check (platform ~ '^[a-z][a-z0-9_]{1,29}$');
