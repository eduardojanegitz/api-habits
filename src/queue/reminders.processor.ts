import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';

@Processor('reminders')
export class RemindersProcessor {
  @Process()
  async handle(job: Job) {
    console.log('Processing reminder job', job.data);
    // aqui você implementa o envio de e-mail ou notificação
  }
}
