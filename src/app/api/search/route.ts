import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { query, engine } = await request.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    // Build search URL based on engine
    let searchUrl = '';
    switch (engine) {
      case 'scholar':
        searchUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(query)}`;
        break;
      case 'pubmed':
        searchUrl = `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`;
        break;
      case 'arxiv':
        searchUrl = `https://arxiv.org/search/?query=${encodeURIComponent(query)}&searchtype=all`;
        break;
      case 'doaj':
        searchUrl = `https://doaj.org/search/articles?source=%7B%22query%22%3A%7B%22query_string%22%3A%7B%22query%22%3A%22${encodeURIComponent(query)}%22%7D%7D%7D`;
        break;
      default:
        searchUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(query)}`;
    }

    // Return direct links
    const results = [
      {
        name: `البحث عن "${query}" في ${engine === 'scholar' ? 'Google Scholar' : engine === 'pubmed' ? 'PubMed' : engine === 'arxiv' ? 'arXiv' : 'DOAJ'}`,
        url: searchUrl,
        snippet: `انقر للبحث مباشرة في قاعدة البيانات`,
      },
    ];

    return NextResponse.json({ results, searchUrl });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Failed to perform search', results: [] },
      { status: 500 }
    );
  }
}
