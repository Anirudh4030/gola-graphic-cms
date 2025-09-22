export default {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'image', title: 'Main Image', type: 'image', options: { hotspot: true } },
    { name: 'link', title: 'Project Link', type: 'url' },
    { name: 'category', title: 'Category', type: 'string', options: {
      list: [
        { title: 'Film Posters', value: 'posters' },
        { title: 'Title Designs', value: 'titles' },
        { title: 'Logos', value: 'logos' },
        { title: 'YouTube', value: 'youtube' },
        { title: 'Social Media', value: 'social' },
        { title: 'Pitch Decks', value: 'pitch' },
      ],
    }},
  ],
}
