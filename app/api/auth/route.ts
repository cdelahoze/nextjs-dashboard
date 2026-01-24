import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from '../../../auth.config';

const handler = NextAuth({
	...authConfig,
	providers: [
		Credentials({
			name: 'Credentials',
			credentials: {
				email: { label: 'Correo electrónico', type: 'text', placeholder: 'user@nextmail.com' },
				password: { label: 'Contraseña', type: 'password' },
			},
			async authorize(credentials) {
				if (
					credentials?.email === 'user@nextmail.com' &&
					credentials?.password === '123456'
				) {
					return { id: '1', name: 'Usuario Next', email: 'user@nextmail.com' };
				}
				return null;
			},
		}),
	],
	session: {
		strategy: 'jwt',
	},
});

// NextAuth's handler type may not match Next.js RouteHandlerConfig exactly
// so cast to `any` to satisfy the app router typings for GET/POST exports.
export const GET = handler as any;
export const POST = handler as any;

