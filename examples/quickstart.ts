import Trackee from '../src/index';

// Free reads only. Set TRACKEE_API_KEY and TRACKEE_BRAND_ID before running.
const client = new Trackee();
const brandId = process.env['TRACKEE_BRAND_ID'];
if (!brandId) throw new Error('Set TRACKEE_BRAND_ID to a saved brand ID.');
const query = { brandId };
const { data: reports } = await client.reports.list({ query });
console.log(reports.data);
const { data: overview } = await client.reports.overview({ query });
console.log(overview.data.selected?.alerts ?? 'No published report yet');
const { data: history } = await client.prompts.history({ query: { ...query, includeUnanswered: true } });
console.log(history.data);
