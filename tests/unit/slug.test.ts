import { describe, it, expect } from 'vitest';
import { categoryToSlug, titleToSlug } from '../../src/utils/slug.ts';

describe('categoryToSlug', () => {
  it('lowercases a single word', () => {
    expect(categoryToSlug('Politics')).toBe('politics');
  });

  it('replaces spaces with hyphens', () => {
    expect(categoryToSlug('World News')).toBe('world-news');
  });

  it('collapses multiple spaces into one hyphen', () => {
    expect(categoryToSlug('Tech  Business')).toBe('tech-business');
  });

  it('handles already lowercase input', () => {
    expect(categoryToSlug('sports')).toBe('sports');
  });

  it('handles all categories from the CMS config', () => {
    const categories = ['Politics', 'Technology', 'Business', 'Sports', 'Health', 'Entertainment', 'World', 'Local'];
    categories.forEach(c => {
      expect(categoryToSlug(c)).toMatch(/^[a-z-]+$/);
    });
  });
});

describe('titleToSlug', () => {
  it('converts a title to kebab-case', () => {
    expect(titleToSlug('Hello World')).toBe('hello-world');
  });

  it('removes special characters', () => {
    expect(titleToSlug('City Eagles: Championship!')).toBe('city-eagles-championship');
  });

  it('collapses multiple hyphens', () => {
    expect(titleToSlug('A  B  C')).toBe('a-b-c');
  });

  it('trims leading and trailing hyphens', () => {
    expect(titleToSlug('  Hello  ')).toBe('hello');
  });
});
