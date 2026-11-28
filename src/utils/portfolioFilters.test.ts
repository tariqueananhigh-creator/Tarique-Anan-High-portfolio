import test from 'node:test';
import assert from 'node:assert/strict';
import { CV_DATA } from '../data/cvData';
import {
  filterPortfolioProjects,
  validateContactInquiry,
  formatInquiryBrief,
} from './portfolioFilters';

test('filterPortfolioProjects returns all projects when category is All and query is empty', () => {
  const result = filterPortfolioProjects(CV_DATA.portfolioProjects, 'All', '');
  assert.equal(result.length, CV_DATA.portfolioProjects.length);
});

test('filterPortfolioProjects narrows by category and search query', () => {
  const thumbnails = filterPortfolioProjects(
    CV_DATA.portfolioProjects,
    'YouTube Thumbnail Design',
    '',
  );
  assert.equal(thumbnails.length, 1);
  assert.equal(thumbnails[0].id, 'youtube-thumbnail-collection');

  const capcutSearch = filterPortfolioProjects(CV_DATA.portfolioProjects, 'All', 'CapCut');
  assert.equal(capcutSearch.length, 2);
});

test('validateContactInquiry rejects empty or malformed fields and accepts valid brief', () => {
  const invalid = validateContactInquiry({
    clientName: 'A',
    clientEmail: 'not-an-email',
    subject: 'Hi',
    projectDetails: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.clientName);
  assert.ok(invalid.errors.clientEmail);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.projectDetails);

  const valid = validateContactInquiry({
    clientName: 'Elena Vance',
    clientEmail: 'elena@luxstudio.co',
    subject: 'YouTube Thumbnail Design Pack',
    projectDetails: 'Need 8 high-contrast documentary thumbnails for our upcoming season.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatInquiryBrief produces structured international client brief', () => {
  const brief = formatInquiryBrief({
    clientName: 'Marcus Reid',
    clientEmail: 'marcus@reidmedia.com',
    subject: 'Monthly Canva Carousel Kit',
    projectDetails: 'Looking for monthly Instagram carousels and CapCut reels.',
  });

  assert.match(brief, /TARIQUE ANAN/);
  assert.match(brief, /Marcus Reid/);
  assert.match(brief, /Monthly Canva Carousel Kit/);
});
