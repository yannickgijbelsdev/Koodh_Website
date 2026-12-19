/**
 * Header photos from Unsplash (free to use under the Unsplash License).
 * They load straight from images.unsplash.com; change an id here to swap a photo.
 */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=75`;

export const photos = {
  header: "/img/header.webp", // green grass from above: the header photo on every page
  home: u("photo-1776875479148-e51ea920282c"), // deep blue background with subtle curved lines (no people)
  radio: u("photo-1478737270239-2f02b77fc618"), // studio microphone
  live: u("photo-1594394489098-74ac04c0fc2e"), // camera filming in a studio
  desk: u("photo-1534972195531-d756b9bfa9f2"), // two screens with code at night
  code: u("photo-1521185496955-15097b20c5fe"), // laptop with code on a wooden desk
  datacenter: u("photo-1558494949-ef010cbdcc31"), // server racks with cabling
};
