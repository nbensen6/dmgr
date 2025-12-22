@echo off
cd /d C:\Users\nbens\dmgr
set DATABASE_URL=postgres://dmgr:RKMnHZxzmo0HktZ@localhost:15432/dmgr
npx drizzle-kit push --force
