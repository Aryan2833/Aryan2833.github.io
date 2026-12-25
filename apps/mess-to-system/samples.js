// Invented examples. The first one is open when the page loads.
{
const SAMPLES = [
  { name: 'Cake orders', text: `Customers call or message on WhatsApp for a cake. Ramesh notes the order in his diary, sometimes he forgets to write the size. Then he tells Farida when he remembers. If the cake is above 2 kg, the owner has to approve the price. Farida bakes the cake and decorates it. Nobody checks the name on the cake. Someone packs it and the delivery boy takes it to the customer. The payment is collected in cash. At night Ramesh copies everything into Excel again, and the total is often wrong.` },
  { name: 'New factory worker', text: `The supervisor finds a new worker and sends him to the office. Meena in HR asks for Aadhaar, bank details and a photo. Half the time the photos are blurry so she keeps calling him. She fills the joining form and then types the same details into Excel again. The form goes to the accountant. He registers the worker for PF when he gets time. The ID card is printed by the shop outside. If the worker leaves in the first week, someone tells HR. Salary is paid on the 7th.` },
  { name: 'Housing society repairs', text: `Residents complain in the WhatsApp group. The messages get buried. The secretary calls the plumber if it looks urgent, otherwise he waits for the Sunday meeting. The plumber visits and gives a quote on paper. The committee approves the quote. The plumber fixes the leak and sends the bill to the treasurer. The treasurer pays the bill but no one knows which bills are pending.` },
];
if (typeof module !== 'undefined') module.exports = SAMPLES; else globalThis.SAMPLES = SAMPLES;
}
