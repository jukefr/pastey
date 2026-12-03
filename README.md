# [pastey](https://codeberg.org/juke/pastey)
a paste service made with NestJS and Prisma

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square)](https://github.com/jukefr/pastey/blob/main/LICENSE)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/cmoswipe)

### Deployment
Available on https://pastey.paas.juke.fr/

A quick frontend demo is available here https://codeberg.org/juke/pastey-front

### Usage
Not really any docs yet, check out `test/app.e2e-spec.ts` and `requests.http` files.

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

## Development

To clone the repository locally:

```bash
$ git clone https://codeberg.org/juke/pastey.git
```

## Contributing

Feel free to contact via the email bellow with a patch or anything.

### Issues
Open new issues by mailing [issues+pastey@juke.fr](mailto:issues+pastey@juke.fr)

---
beep boop

