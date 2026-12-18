alter table addresses add column if not exists user_id integer references users(id);
