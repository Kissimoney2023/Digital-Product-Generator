import { prisma } from '@/lib/db';
import { buildCsvExport, buildHtmlExport, buildJsonExport, buildMarkdownExport } from '@/lib/exports';
import { exportRequestSchema } from '@/lib/validators';

const contentTypes = {
  markdown: 'text/markdown; charset=utf-8',
  json: 'application/json; charset=utf-8',
  html: 'text/html; charset=utf-8',
  csv: 'text/csv; charset=utf-8',
};

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const { productId, format } = exportRequestSchema.parse(json);
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product) {
      return new Response('Not found', { status: 404 });
    }

    const content = {
      markdown: buildMarkdownExport(product),
      json: buildJsonExport(product),
      html: buildHtmlExport(product),
      csv: buildCsvExport(product),
    }[format];

    return new Response(content, {
      status: 200,
      headers: {
        'Content-Type': contentTypes[format],
        'Content-Disposition': `attachment; filename="${product.id}.${format === 'markdown' ? 'md' : format}"`,
      },
    });
  } catch (error) {
    console.error(error);
    return new Response('Export failed', { status: 400 });
  }
}
