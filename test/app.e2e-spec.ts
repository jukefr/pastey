import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service';
import * as pactum from 'pactum';
import { AuthDto } from '../src/auth/dto';
import { EditUserDto } from '../src/user/dto';
import { CreatePasteDto, EditPasteDto } from '../src/paste/dto';

describe('App e2e', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      // ! For DTOs
      new ValidationPipe({
        whitelist: true, // ! To Prevent Random Arguments
      }),
    );
    await app.init();

    prisma = app.get(PrismaService);
    await prisma.cleanDb(); // ! clean the db before runs

    pactum.request.setBaseUrl('http://localhost:1234');
    await app.listen(1234);
  });

  afterAll(async () => {
    await app.close();
  });

  const userDto: AuthDto = {
    email: 'testing@example.com',
    password: '123456',
  };

  describe('Auth', () => {
    describe('Signup', () => {
      it('should throw if email empty', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody({
            password: userDto.password,
          })
          .expectStatus(400);
      });
      it('should throw if password empty', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody({
            email: userDto.email,
          })
          .expectStatus(400);
      });
      it('should throw if no body', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody({})
          .expectStatus(400);
      });
      it('should signup', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody(userDto)
          .expectStatus(201);
      });
      it('should signup a second user', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody({
            ...userDto,
            email: 'seconduser@example.com',
          })
          .stores('access_token_bis', 'access_token')
          .expectStatus(201);
      });
      it('should throw if email already in use', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody(userDto)
          .expectStatus(403);
      });
    });

    describe('Login', () => {
      it('should throw if email empty', () => {
        return pactum
          .spec()
          .post('/auth/login')
          .withBody({
            password: userDto.password,
          })
          .expectStatus(400);
      });
      it('should throw if password empty', () => {
        return pactum
          .spec()
          .post('/auth/login')
          .withBody({
            email: userDto.email,
          })
          .expectStatus(400);
      });
      it('should throw if no body', () => {
        return pactum.spec().post('/auth/login').withBody({}).expectStatus(400);
      });
      it('should login', () => {
        return pactum
          .spec()
          .post('/auth/login')
          .withBody(userDto)
          .expectStatus(200)
          .stores('access_token', 'access_token');
      });
    });
  });

  describe('User', () => {
    describe('Get Current User', () => {
      it('should get current user', () => {
        return pactum
          .spec()
          .get('/users/me')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .expectStatus(200);
      });
      it('should throw if token not passed', () => {
        return pactum.spec().get('/users/me').expectStatus(401);
      });
    });
    describe('Edit User', () => {
      const userEditedDto: EditUserDto = {
        email: 'edited@example.com',
        firstName: 'Jane',
        lastName: 'Doe',
      };
      it('should edit current user', () => {
        return pactum
          .spec()
          .patch('/users')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody(userEditedDto)
          .expectStatus(200)
          .expectBodyContains(userEditedDto.email)
          .expectBodyContains(userEditedDto.firstName)
          .expectBodyContains(userEditedDto.lastName);
      });
      it('should throw unauthorized with new email on request', () => {
        return pactum
          .spec()
          .get('/users/me')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .expectStatus(401);
      });
      it('should be able to login again', () => {
        return pactum
          .spec()
          .post('/auth/login')
          .withBody({
            email: userEditedDto.email,
            password: userDto.password,
          })
          .expectStatus(200)
          .stores('access_token', 'access_token');
      });
      it('should throw on edit current user with bad body', () => {
        return pactum
          .spec()
          .patch('/users')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody({
            email: 123,
          })
          .expectStatus(400);
      });
    });
  });
  describe('Pastes', () => {
    const createPasteDto: CreatePasteDto = {
      title: 'Test Paste',
      description: 'How very cool',
      language: 'html',
      content: '<h1>Hello World</h1>',
    };
    describe('Create Paste', () => {
      it('should throw if not logged in', () => {
        return pactum
          .spec()
          .post('/pastes')
          .withBody(createPasteDto)
          .expectStatus(401);
      });
      it('should throw on bad language passed', () => {
        return pactum
          .spec()
          .post('/pastes')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody({
            ...createPasteDto,
            language: 'i do not exist',
          })
          .expectStatus(400);
      });
      it('should throw on bad body', () => {
        return pactum
          .spec()
          .post('/pastes')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody({
            ...createPasteDto,
            content: 123,
          })
          .expectStatus(400);
      });
      it('should create a paste', () => {
        return pactum
          .spec()
          .post('/pastes')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody(createPasteDto)
          .expectStatus(201)
          .stores('paste_id', 'id');
      });
    });
    describe('Get Paste By Id', () => {
      it('should throw if it doesnt exist', () => {
        return pactum.spec().get('/pastes/0').expectStatus(404);
      });
      it('should get a paste', () => {
        return pactum
          .spec()
          .get('/pastes/$S{paste_id}')
          .expectStatus(200)
          .expectBodyContains(createPasteDto.title)
          .expectBodyContains(createPasteDto.description)
          .expectBodyContains(createPasteDto.language)
          .expectBodyContains(createPasteDto.content);
      });
    });
    describe('Edit Paste By Id', () => {
      const editedPasteDto: EditPasteDto = {
        content: '<h1>I was edited!</h1>',
      };

      it('should throw if not logged in', () => {
        return pactum
          .spec()
          .patch('/pastes/$S{paste_id}')
          .withBody(editedPasteDto)
          .expectStatus(401);
      });
      it('should throw if not owned by the user', () => {
        return pactum
          .spec()
          .patch('/pastes/$S{paste_id}')
          .withHeaders({
            Authorization: 'Bearer $S{access_token_bis}',
          })
          .withBody(editedPasteDto)
          .expectStatus(403);
      });
      it('should throw if bad language passed', () => {
        return pactum
          .spec()
          .patch('/pastes/$S{paste_id}')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody({
            ...editedPasteDto,
            language: 'i do not exist',
          })
          .expectStatus(400);
      });
      it('should throw if bad body', () => {
        return pactum
          .spec()
          .patch('/pastes/$S{paste_id}')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody({
            ...editedPasteDto,
            content: 123,
          })
          .expectStatus(400);
      });
      it('should edit a paste', () => {
        return pactum
          .spec()
          .patch('/pastes/$S{paste_id}')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .withBody(editedPasteDto)
          .expectStatus(200)
          .expectBodyContains(createPasteDto.title)
          .expectBodyContains(createPasteDto.description)
          .expectBodyContains(createPasteDto.language)
          .expectBodyContains(editedPasteDto.content);
      });
    });
    describe('Delete Paste By Id', () => {
      it('should throw if not owned by the user', () => {
        return pactum
          .spec()
          .delete('/pastes/$S{paste_id}')
          .withHeaders({
            Authorization: 'Bearer $S{access_token_bis}',
          })
          .expectStatus(403);
      });
      it('should throw if the paste does not exist', () => {
        return pactum
          .spec()
          .delete('/pastes/0')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .expectStatus(404);
      });
      it('should throw if not logged in', () => {
        return pactum.spec().delete('/pastes/$S{paste_id}').expectStatus(401);
      });
      it('should delete a paste', () => {
        return pactum
          .spec()
          .delete('/pastes/$S{paste_id}')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .expectStatus(204);
      });
    });
  });
});
