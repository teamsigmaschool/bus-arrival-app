//Step 1: Setup HTML Elements
const fetchingContainer = document.getElementById('fetching-container');
const fetchedContainer = document.getElementById('fetched-container');

//Step 2: Fetch Bus Arrival Data (Async Call)
async function fetchBusArrival(busStopId) {
  const response = await fetch(
    `https://sg-bus-arrivals.vercel.app/?id=${busStopId}`
  );
  if (response.ok) {
    const data = await response.json();
    return data;
  } else {
    throw new Error('Error fetching bus arrival data.');
  }
}

//Step 3: Format and Display Bus Data
function formatArrivalData(arrivalData) {
  const buses = arrivalData.services;
  //Step 6: Display Total Number of Buses + Show “Arriving”
  const formattedData = [];
  formattedData.push(
    `<div><strong>Total Buses:</strong> ${buses.length}</div>`
  );

  for (const bus of buses) {
    const arrivalText =
      bus.next_bus_mins <= 0 ? 'Arriving' : `${bus.next_bus_mins} min(s)`;
    formattedData.push(`
      <li>
        <div><strong>Bus ${bus.bus_no}</strong></div>
        <div>${arrivalText}</div>
      </li>
    `);
  }
  return formattedData;
}

//Step 4: Show and Hide Loading Screens
function displayBusArrival(busStopId) {
  fetchingContainer.style.display = 'flex';
  fetchedContainer.style.display = 'none';
  fetchBusArrival(busStopId)
    .then((arrivalData) => {
      const formatted = formatArrivalData(arrivalData);
      fetchingContainer.style.display = 'none';
      fetchedContainer.style.display = 'block';
      document.getElementById('bus-stop-list').innerHTML = formatted.join('');
    })
    .catch((error) => {
      console.error('Error:', error);
      fetchingContainer.style.display = 'none';
    });
}

//Step 7: Auto-Update Bus Arrivals Every 5 Seconds
let updateInterval;

//Step 5: Create the getBusTiming() Function
function getBusTiming() {
  const busStopId = document.getElementById('bus-stop-id').value;
  displayBusArrival(busStopId);
  if (updateInterval) clearInterval(updateInterval);
  updateInterval = setInterval(() => displayBusArrival(busStopId), 5000);
}
