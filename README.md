<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

NestJS Authentication & Authorization loyihasi. Bu loyihada JWT autentifikatsiya, rol asosli ruxsat berish (RBAC), va to'liq user management tizimi amalga oshirilgan.

## Xususiyatlari

- ✅ JWT autentifikatsiya (login/register)
- ✅ Role-based access control (RBAC)
- ✅ JWT Auth Guard
- ✅ Roles Guard
- ✅ User management (CRUD)
- ✅ Password hashing (bcrypt)
- ✅ Environment variables (.env)
- ✅ Validation (class-validator)
- ✅ TypeScript

## Texnologiyalar

- NestJS 11
- TypeScript
- JWT (JSON Web Tokens)
- Passport.js
- bcrypt
- class-validator
- @nestjs/config

## Project setup

```bash
$ pnpm install
```

## Environment Variables

`.env` faylini yarating va quyidagi ma'lumotlarni kiriting:

```env
JWT_SECRET=your-super-secret-key-change-this-in-production
JWT_EXPIRES_IN=1d
PORT=3000
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## API Endpoints

### Auth Endpoints

#### POST /auth/register
Yangi foydalanuvchi ro'yxatdan o'tkazish
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Yoki role ni belgilash bilan:
```json
{
  "email": "admin@example.com",
  "password": "admin123456",
  "role": "admin"
}
```

**Role qiymatlari:** `user` (default) yoki `admin`

#### POST /auth/login
Tizimga kirish
```json
{
  "email": "admin@gmail.com",
  "password": "admin"
}
```

#### GET /auth/profile
Foydalanuvchi profilini olish (JWT token kerak)
```
Authorization: Bearer <token>
```

#### GET /auth/admin
Admin ma'lumotlarini olish (Admin roli kerak)
```
Authorization: Bearer <admin_token>
```

### Users Endpoints

#### GET /users
Barcha foydalanuvchilarni ko'rish (Admin roli kerak)
```
Authorization: Bearer <admin_token>
```

#### GET /users/me
O'z profilini ko'rish (JWT token kerak, har qanday user)
```
Authorization: Bearer <token>
```

#### GET /users/:id
Foydalanuvchini ID bo'yicha olish
- Admin: har qanday userni ko'ra oladi
- User: faqat o'z profilini ko'ra oladi
```
Authorization: Bearer <token>
```

#### POST /users
Yangi foydalanuvchi yaratish (JWT token kerak)
- Admin: admin yoki user yarata oladi
- User: faqat user yarata oladi (admin yarata olmaydi)
```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "role": "user"
}
```

#### PATCH /users/:id
Foydalanuvchi ma'lumotlarini yangilash
- Admin: har qanday userni yangilashi va rolini o'zgartirishi mumkin
- User: faqat o'z ma'lumotlarini yangilashi mumkin (rolini o'zgartira olmaydi)
```json
{
  "email": "updated@example.com"
}
```

#### DELETE /users/:id
Foydalanuvchini o'chirish (Admin roli kerak)
```
Authorization: Bearer <admin_token>
```

## Default Users

Loyiha avtomatik ravishda admin foydalanuvchini yaratadi:
- **Email:** admin@gmail.com
- **Password:** admin
- **Role:** admin

## Role-Based Permissions

| Endpoint | Admin | User |
|----------|-------|------|
| POST /auth/login | ✅ | ✅ |
| POST /auth/register | ✅ | ✅ |
| GET /auth/profile | ✅ | ✅ |
| GET /auth/admin | ✅ | ❌ |
| GET /users | ✅ | ❌ |
| GET /users/me | ✅ | ✅ |
| GET /users/:id | ✅ (har qanday user) | ✅ (faqat o'zi) |
| POST /users | ✅ (admin yarata oladi) | ✅ (faqat user yarata oladi) |
| PATCH /users/:id | ✅ (har qanday user, rol o'zgartira oladi) | ✅ (faqat o'zi, rol o'zgartira olmaydi) |
| DELETE /users/:id | ✅ | ❌ |

### Tushuntirish:
- **Admin**: Hamma narsaga to'liq ruxsati bor
- **User**: Faqat o'z ma'lumotlarini ko'rishi va tahrirlashi mumkin
- User o'z rolini "admin" ga o'zgartira olmaydi
- User admin foydalanuvchi yarata olmaydi

## Testing

`api-test.http` faylidan foydalanib REST Client extension orqali API larni test qilishingiz mumkin.

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
