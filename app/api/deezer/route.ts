import { NextRequest, NextResponse } from 'next/server';

interface DeezerTrack {
  id: number;
  title: string;
  artist: {
    name: string;
  };
  preview: string;
}

interface DeezerResponse {
  data: DeezerTrack[];
}

const GENRES = ['pop', 'rock', 'hip hop', 'electronic', 'r&b', 'jazz', 'latin', 'indie'];

function getRandomGenre(): string {
  return GENRES[Math.floor(Math.random() * GENRES.length)];
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const genre = searchParams.get('genre') || getRandomGenre();

  try {
    const response = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(genre)}&limit=50`,
      { next: { revalidate: 0 } }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from Deezer');
    }

    const data: DeezerResponse = await response.json();

    // Filter tracks that have a preview URL
    const tracksWithPreview = data.data.filter((track) => track.preview);

    if (tracksWithPreview.length < 4) {
      return NextResponse.json(
        { error: 'Not enough tracks found' },
        { status: 404 }
      );
    }

    // Shuffle and select tracks
    const shuffledTracks = shuffleArray(tracksWithPreview);

    // Format response
    const formattedTracks = shuffledTracks.map((track) => ({
      id: track.id,
      title: track.title,
      artist: track.artist.name,
      preview: track.preview,
    }));

    return NextResponse.json(formattedTracks);
  } catch (error) {
    console.error('Deezer API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tracks' },
      { status: 500 }
    );
  }
}
