import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(
  Strategy,
  'jwt', // ! name used for passport AuthGuard
) {
  constructor(private config: ConfigService) {
    super({
      // ! Because we extend
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get('JWT_SECRET'),
    });
  }

  public validate(payload: any) {
    // ! Behind the scenes req.user is set with this payload
    return payload;
  }
}
