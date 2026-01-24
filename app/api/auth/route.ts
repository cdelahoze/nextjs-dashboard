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

export { handler as GET, handler as POST };

