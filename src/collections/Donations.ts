import type { CollectionConfig } from 'payload'

// Donation pledges submitted from the public /donate page. There is no online
// payment gateway yet: the team follows up with each donor to complete the gift.
// Submissions come in via the server action in src/app/(frontend)/donate/actions.js
// (Local API), so public REST access stays closed.
export const Donations: CollectionConfig = {
  slug: 'donations',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['firstName', 'lastName', 'amount', 'currency', 'frequency', 'status', 'createdAt'],
    description: 'Donation pledges from the website. Follow up with each donor to complete their gift.',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'firstName', type: 'text', required: true },
    { name: 'lastName', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'organisation', type: 'text' },
    { name: 'amount', type: 'number', required: true, min: 1 },
    {
      name: 'currency',
      type: 'select',
      required: true,
      defaultValue: 'UGX',
      options: ['UGX', 'USD', 'GBP', 'EUR'],
    },
    {
      name: 'frequency',
      type: 'select',
      required: true,
      defaultValue: 'one-off',
      options: [
        { label: 'One-off', value: 'one-off' },
        { label: 'Monthly', value: 'monthly' },
      ],
    },
    { name: 'message', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Received', value: 'received' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}
