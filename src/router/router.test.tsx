import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { routes } from './router';
import { fetchCharacters, fetchCharacterById } from '../api/fetchCharacters';
import type { CharacterResponse, Character } from '../types/types';

vi.mock('../api/fetchCharacters');

const mockDataRick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: 'https://rickandmortyapi.com/api/location/1',
  },
  location: {
    name: 'Earth (Replacement Dimension)',
    url: 'https://rickandmortyapi.com/api/location/20',
  },
  image: '1.jpeg',
  episode: [],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

const mockDataMorty: Character = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth',
    url: 'https://rickandmortyapi.com/api/location/1',
  },
  location: {
    name: 'Earth',
    url: 'https://rickandmortyapi.com/api/location/20',
  },
  image: '2.jpeg',
  episode: [],
  url: 'https://rickandmortyapi.com/api/character/2',
  created: '2017-11-04T18:50:21.651Z',
};

const mockData: CharacterResponse = {
  info: {
    count: 1,
    pages: 2,
    next: 'url',
    prev: null,
  },
  results: [mockDataRick],
};

const mockDataSecondPage: CharacterResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: 'url',
  },
  results: [mockDataMorty],
};

const mockDataNotFound: CharacterResponse = {
  info: {
    count: 0,
    pages: 0,
    next: null,
    prev: null,
  },
  results: [],
};

describe('App routing and interactions with details', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should redirect to /characters/?page=1 and render the characters page by default', async () => {
    vi.mocked(fetchCharacters).mockResolvedValueOnce(mockData);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(<RouterProvider router={router} />);

    expect(await screen.findByText(/Rick Sanchez/iu)).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1');
  });

  it('should render the character details page when navigating to /characters/:id', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCharacters).mockResolvedValueOnce(mockData);
    vi.mocked(fetchCharacterById).mockResolvedValueOnce(mockDataRick);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('link', { name: /Rick Sanchez/iu }));
    expect(router.state.location.pathname).toBe('/characters/1');
    expect(router.state.location.search).toBe('?page=1');
    expect(await screen.findByText(/Earth \(C-137\)/iu)).toBeInTheDocument();

    await user.click(await screen.findByRole('button', { name: /close/iu }));
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1');
    expect(await screen.queryByText(/Earth \(C-137\)/iu)).not.toBeInTheDocument();
  });
});

describe('App routing and interactions with pagination', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render second page while pagination', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCharacters)
      .mockResolvedValueOnce(mockData)
      .mockResolvedValueOnce(mockDataSecondPage);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('button', { name: /Next/iu }));
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=2');
    expect(await screen.findByText(/Morty Smith/iu)).toBeInTheDocument();
  });

  it('should render first page while pagination after navigating to second page', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCharacters)
      .mockResolvedValueOnce(mockDataSecondPage)
      .mockResolvedValueOnce(mockData);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/characters?page=2'],
    });
    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('button', { name: /Prev/iu }));
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1');
    expect(await screen.findByText(/Rick Sanchez/iu)).toBeInTheDocument();
  });
});

describe('App routing and interactions with search', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render catalog with correct search results', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCharacters).mockResolvedValue(mockData);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('textbox'));
    await user.type(await screen.findByRole('textbox'), 'rick');
    await user.click(await screen.findByRole('button', { name: /Search/iu }));
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1&search=rick');
    expect(await screen.findByText(/Rick Sanchez/iu)).toBeInTheDocument();
  });

  it('should render catalog with empty catalog and clear message', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCharacters)
      .mockResolvedValueOnce(mockData)
      .mockResolvedValueOnce(mockDataNotFound);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('textbox'));
    await user.type(await screen.findByRole('textbox'), 'iwuhgingvqoivwgn');
    await user.click(await screen.findByRole('button', { name: /Search/iu }));
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1&search=iwuhgingvqoivwgn');
    expect(await screen.findByText(/No characters found\./iu)).toBeInTheDocument();
  });
});

describe('App routing About page and Not Found page', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render About page while navigating to it', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCharacters).mockResolvedValueOnce(mockData);
    const router = createMemoryRouter(routes, {
      initialEntries: ['/'],
    });
    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('link', { name: /About/iu }));
    expect(router.state.location.pathname).toBe('/about');
    expect(await screen.findByText(/About Page/iu)).toBeInTheDocument();
  });

  it('should render Not Found page while navigating to an unknown route', async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ['/unknown'],
    });
    render(<RouterProvider router={router} />);

    expect(await screen.findByText(/Page Not Found/iu)).toBeInTheDocument();
  });
});

describe('App routing page with wrong parameters', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(['abc', '-500'])(
    'redirects to page=1 when page param is invalid (%s)',
    async (badPage) => {
      vi.mocked(fetchCharacters).mockResolvedValueOnce(mockData);
      const router = createMemoryRouter(routes, {
        initialEntries: [`/characters?page=${badPage}`],
      });
      render(<RouterProvider router={router} />);

      expect(await screen.findByText(/Rick Sanchez/iu)).toBeInTheDocument();
      expect(router.state.location.pathname).toBe('/characters');
      expect(router.state.location.search).toBe('?page=1');
    },
  );

  it('redirects to page=1 when page exceeds total pages (page=500)', async () => {
    vi.mocked(fetchCharacters)
      .mockResolvedValueOnce(mockDataNotFound)
      .mockResolvedValueOnce(mockData);

    const router = createMemoryRouter(routes, {
      initialEntries: ['/characters?page=500'],
    });
    render(<RouterProvider router={router} />);

    expect(await screen.findByText(/Rick Sanchez/iu)).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1');
  });
});
