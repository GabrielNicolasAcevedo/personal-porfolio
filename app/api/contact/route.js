import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
    try {
        const body = await request.json();

        const { firstname, lastname, email, service, message } = body;

        // 1. Validate required fields
        if (!firstname || !lastname || !email || !service || !message) {
            return Response.json(
                { error: "Please complete all fields." },
                { status: 400 }
            );
        }

        // 2. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return Response.json(
                { error: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        // 3. Send the email
        const { data, error } = await resend.emails.send({
            from: "Acevedo Dev <onboarding@resend.dev>",
            to: ["gabrielacevedodev@gmail.com"],
            replyTo: email,
            subject: `New portfolio inquiry — ${service}`,
            text: `
                Name: ${firstname} ${lastname}
                Email: ${email}
                Service: ${service}

                Message:
                ${message}
      `,
        });

        if (error) {
            console.error("Resend error:", error);

            return Response.json(
                { error: "Something went wrong while sending your message." },
                { status: 500 }
            );
        }

        // 4. Confirm successful submission
        return Response.json(
            { message: "Your message has been sent successfully!", id: data.id },
            { status: 200 }
        );
    } catch (error) {
        console.error("Contact API error:", error);

        return Response.json(
            { error: "Unable to process your request." },
            { status: 500 }
        );
    }
}