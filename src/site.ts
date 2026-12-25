// Facts shared by both languages. Leave a value null until it is confirmed:
// the page then shows a placeholder or an inactive button.
export const site = {
  // URL that receives the contact form, e.g. 'https://formspree.io/f/<form id>'
  formEndpoint: 'https://formspree.io/f/mkjbkjdv' as string | null,
  // Path of the PDF inside public/, e.g. '/validation-note.pdf'
  validationNote: null as string | null,
};
