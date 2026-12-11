import { RESEND_API_KEY, CONTACT_TO_EMAIL } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

const allowedTopics = new Set([
	'landmarks',
	'festivals',
	'mount-apo',
	'accessibility',
]);

const getTextField = (formData, name) => {
	const value = formData.get(name);
	return typeof value === 'string' ? value.trim() : '';
};

export async function POST({ request, redirect }) {
	let formData;
	try {
		formData = await request.formData();
	} catch (error) {
		console.error('Unable to parse visitor inquiry form data.', error);
		return redirect('/error', 303);
	}

	if (getTextField(formData, 'website')) {
		return redirect('/thanks', 303);
	}

	const name = getTextField(formData, 'name');
	const email = getTextField(formData, 'email');
	const topic = getTextField(formData, 'topic');
	const message = getTextField(formData, 'message');
	const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	if (
		!name ||
		name.length > 100 ||
		!emailLooksValid ||
		email.length > 254 ||
		!allowedTopics.has(topic) ||
		!message ||
		message.length > 2000
	) {
		return redirect('/error', 303);
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL.');
		return redirect('/error', 303);
	}

	const resend = new Resend(RESEND_API_KEY);
	try {
		const { error } = await resend.emails.send({
			from: 'Davao City Heritage Guide <onboarding@resend.dev>',
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: `Davao visitor inquiry: ${topic}`,
			text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
		});

		if (error) {
			console.error('Resend could not send the visitor inquiry.', error);
			return redirect('/error', 303);
		}
	} catch (error) {
		console.error('Resend request failed while sending the visitor inquiry.', error);
		return redirect('/error', 303);
	}

	return redirect('/thanks', 303);
}
