import test from 'node:test';
import assert from 'node:assert/strict';
import { CV_DATA, type PageSlug } from '../data/cvData';
import { GOOGLE_SITE_PAGES, generateGoogleSitesEmbedCode } from './googleSitesEmbed';

test('GOOGLE_SITE_PAGES defines exactly five pages matching Master Prompt structure', () => {
  assert.equal(GOOGLE_SITE_PAGES.length, 5);
  const slugs = GOOGLE_SITE_PAGES.map((p) => p.slug);
  assert.deepEqual(slugs, ['home', 'about', 'portfolio', 'services', 'contact']);
});

test('every generated Google Sites embed page is standalone HTML with Luxury Dark #0B0B0F + Champagne Gold #D6B779 + Royal Violet #7C3AED theme', () => {
  const pages: PageSlug[] = ['home', 'about', 'portfolio', 'services', 'contact'];

  for (const page of pages) {
    const html = generateGoogleSitesEmbedCode(page);
    assert.match(html, /^<!DOCTYPE html>/);
    assert.match(html, /#0B0B0F/);
    assert.match(html, /#D6B779/);
    assert.match(html, /#7C3AED/);
    assert.match(html, /lux-ring/);
    assert.match(html, /Tarique Anan/);
  }
});

test('embed pages include authentic CV details and clearly labeled Demo Concepts', () => {
  const homeHtml = generateGoogleSitesEmbedCode('home');
  assert.match(homeHtml, /Available for Freelance Projects/);

  const aboutHtml = generateGoogleSitesEmbedCode('about');
  assert.match(aboutHtml, /Bright Academy/);
  assert.match(aboutHtml, /Future Goal/);
  assert.match(aboutHtml, /Best Teacher Award/);
  assert.match(aboutHtml, /Fundamentals of Digital Marketing/);
  assert.match(aboutHtml, /4\.19 \/ 5\.00/);

  const portfolioHtml = generateGoogleSitesEmbedCode('portfolio');
  assert.match(portfolioHtml, /Demo Concept/);

  const contactHtml = generateGoogleSitesEmbedCode('contact');
  assert.ok(contactHtml.includes(CV_DATA.identity.email));
});
