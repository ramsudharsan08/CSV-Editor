import Papa from 'papaparse';
import { faker } from '@faker-js/faker';

export function parseCSV(file, callback) {
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => callback(results.data),
  });
}

export function exportCSV(data) {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  return blob;
}

export function generateFakeBooks(count = 10000) {
  const books = [];
  for (let i = 0; i < count; i++) {
    books.push({
      Title: faker.lorem.words(3),
      Author: faker.person.fullName(),
      Genre: faker.music.genre(),
      PublishedYear: faker.date.past({ years: 50 }).getFullYear(),
      ISBN: faker.string.alphanumeric(13),
    });
  }
  return books;
}
