import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService {
  private getClient() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;
    if (!url || !key) {
      throw new InternalServerErrorException('SUPABASE_URL ou SUPABASE_SERVICE_KEY não configurados no .env');
    }
    return createClient(url, key);
  }

  async enviar(arquivo: Express.Multer.File): Promise<string> {
    const bucket = process.env.SUPABASE_BUCKET || 'anexos';
    const caminho = `tarefas/${randomUUID()}-${arquivo.originalname}`;

    const supabase = this.getClient();
    const { error } = await supabase.storage
      .from(bucket)
      .upload(caminho, arquivo.buffer, { contentType: arquivo.mimetype });

    if (error) throw new InternalServerErrorException(error.message);

    const { data } = supabase.storage.from(bucket).getPublicUrl(caminho);
    return data.publicUrl;
  }
}