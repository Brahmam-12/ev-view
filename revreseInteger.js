// Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.
// Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

// Input: x = 123
// Output: 321

// Input: x = -123
// Output: -321

// Input: x = 120
// Output: 21
 
// Constraints:
// -231 <= x <= 231 - 1

// Function to generate random data
function generateRandomData(numEntries) {
    const data = [];
    const countries = ["USA", "China", "India", "Germany", "Brazil", "Russia", "Japan", "UK", "France", "Canada"];
    const rules = ["Rule1", "Rule2", "Rule3", "Rule4", "Rule5"];

    for (let i = 0; i < numEntries; i++) {
        const country = countries[Math.floor(Math.random() * countries.length)];
        const latitude = (Math.random() * 180 - 90).toFixed(6);
        const longitude = (Math.random() * 360 - 180).toFixed(6);
        const hitCount = Math.floor(Math.random() * 1000);
        const destPort = Math.floor(Math.random() * 65535);

        data.push({
            device_id: '6N83bkUbYF_rrPF',
            time: new Date().toISOString(),
            rule_name: rules[Math.floor(Math.random() * rules.length)],
            source_ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
            hit_count: hitCount,
            dest_port: destPort,
            country_name: country,
            latitude: latitude,
            longitude: longitude,
            customer_id: 'YUhXUqxDV-VKOi1'
        });
    }
    return data;
}

const randomData = generateRandomData(10); // Generate 100 random entries
console.log(randomData);

