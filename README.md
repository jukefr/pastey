# nestjs-api-tutorial

### Prisma
```bash
$ npx prisma migrate dev # Generates the migration
# Also applies a 
# $ prisma generate
# which will create the corresponding type annotations for our schema to use in TS
```

```bash
$ npx prisma studio # Explore the database on http://localhost:5555
```

```bash
$ npm run db:dev:recreate # Recreate db and apply migrations
```