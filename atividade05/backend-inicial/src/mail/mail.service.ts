import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private getClient(): Resend | null {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn('RESEND_API_KEY não configurada; e-mail não será enviado.');
      return null;
    }
    return new Resend(apiKey);
  }

  async tarefaCriada(para: string, titulo: string) {
    const resend = this.getClient();
    if (!resend) return;

    await resend.emails.send({
      from: process.env.MAIL_FROM || 'Tarefas <onboarding@resend.dev>',
      to: para,
      subject: 'Nova tarefa criada',
      html: `<p>Sua tarefa <b>${titulo}</b> foi criada.</p>`,
    });
  }
}