
    // ========================== UI INTERACTIONS ==========================
  
/// Filter tools based on input search
function filterTools() {
  const input = document.getElementById("toolSearch").value.toLowerCase();
  const cards = document.querySelectorAll(".glass-card");

  cards.forEach(card => {
    const text = card.querySelector(".text").innerText.toLowerCase();
    card.style.display = text.includes(input) ? "flex" : "none";
  });
}


// Open a specific tool by ID
    function openTool(toolId) {

      document.getElementById("mainButtons").style.display = "none";
      document.getElementById("toolContainer").style.display = "block";
  
      const tools = document.querySelectorAll(".tool");
      tools.forEach(t => t.style.display = "none");
  
      document.getElementById(toolId).style.display = "block";
    }
  
// Close a specific tool and show main menu
    function closeTool(toolId) {
      document.getElementById(toolId).style.display = "none";
      document.getElementById("toolContainer").style.display = "none";
      document.getElementById("mainButtons").style.display = "grid";
    }

// notification   
    function showNotification(message) {
        const notify = document.getElementById('notify');
        const msgSpan = document.getElementById('notifyMessage');
      
        // Replace newlines with <br> for HTML rendering
        msgSpan.innerHTML = message.replace(/\n/g, '<br>');
        notify.style.display = 'block';
      
        // On mobile only: auto-hide after 5s
        if (window.innerWidth <= 768) {
            setTimeout(() => { notify.style.display = 'none';}, 10000);
        }
        else {
            setTimeout(() => { notify.style.display = 'none';}, 10000);
        }
        
      }
              function closeNotification() {
            document.getElementById('notify').style.display = 'none';
        }
  
    
    // ========================== TEMPERATURE ==========================
  
    function convertTemperature() {
      let temp = document.getElementById("tempInput").value;
      let scale = document.getElementById("tempScale").value;
      let result;
  
      if (scale === 'CtoF') {
        result = (temp * 9/5) + 32;
        document.getElementById("tempResult").innerText = `${temp}°C = ${result.toFixed(2)}°F`;
      } else {
        result = (temp - 32) * 5/9;
        document.getElementById("tempResult").innerText = `${temp}°F = ${result.toFixed(2)}°C`;
      }
    }
  
    // ========================== AGE CALCULATOR ==========================
  
    function calculateAge() {
      const dob = new Date(document.getElementById("birthDate").value);
      const today = new Date();
      let ageYears = today.getFullYear() - dob.getFullYear();
      let ageMonths = today.getMonth() - dob.getMonth();
      let ageDays = today.getDate() - dob.getDate();
  
      if (ageDays < 0) {
        ageMonths--;
        ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      }
  
      if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
      }
  
      document.getElementById("ageResult").innerText = `You are ${ageYears} years, ${ageMonths} months, and ${ageDays} days old.`;
    }
  
    // ========================== MONEY CONVERTER ==========================
  
    function convertMoney() {
      const amount = parseFloat(document.getElementById("moneyInput").value);
      const conversion = document.getElementById("moneyScale").value;
      let result = 0;
      let label = "";
  
      if (isNaN(amount)) {
        document.getElementById("moneyResult").innerText = "Please enter a valid amount.";
        return;
      }
  
      switch (conversion) {
        case "USD_EUR": result = amount * 0.92; label = "EUR"; break;
        case "EUR_USD": result = amount * 1.09; label = "USD"; break;
        case "USD_GBP": result = amount * 0.79; label = "GBP"; break;
        case "GBP_USD": result = amount * 1.27; label = "USD"; break;
        case "USD_INR": result = amount * 83.30; label = "INR"; break;
        case "INR_USD": result = amount * 0.012; label = "USD"; break;
      }
  
      document.getElementById("moneyResult").innerText = `Converted: ${result.toFixed(2)} ${label}`;
    }
  
    // ========================== LENGTH CONVERTER ==========================
  
function convertLength() {
  const value = parseFloat(document.getElementById("lengthInput").value);
  const scale = document.getElementById("lengthScale").value;
  let result;

  if (isNaN(value)) {
    document.getElementById("lengthResult").innerText = "Please enter a valid number";
    return;
  }

  switch (scale) {
    case "m_to_km":
      result = value / 1000;
      break;
    case "km_to_m":
      result = value * 1000;
      break;
    case "cm_to_m":
      result = value / 100;
      break;
    case "m_to_cm":
      result = value * 100;
      break;
    case "inch_to_cm":
      result = value * 2.54;
      break;
    case "cm_to_inch":
      result = value / 2.54;
      break;
    case "ft_to_m":
      result = value * 0.3048;
      break;
    case "m_to_ft":
      result = value * 3.28084;
      break;
  }

  document.getElementById("lengthResult").innerText =
    `Converted Value: ${result.toFixed(2)}`;
}

  
    // ========================== VOLUME CONVERTER ==========================
  
    function convertVolume() {
      const value = parseFloat(document.getElementById("volumeInput").value);
      const scale = document.getElementById("volumeScale").value;
      let result = 0;
      switch (scale) {
        case "l_ml": result = value * 1000; break;
        case "ml_l": result = value / 1000; break;
        case "l_gal": result = value * 0.264172; break;
        case "gal_l": result = value / 0.264172; break;
      }
      document.getElementById("volumeResult").innerText = `Converted: ${result.toFixed(2)}`;
    }
  
    // ========================== AREA CALCULATORS ==========================
  
    function calculateRectangleArea() {
      const l = parseFloat(document.getElementById("rectLength").value);
      const w = parseFloat(document.getElementById("rectWidth").value);
      document.getElementById("rectangleResult").innerText = isNaN(l) || isNaN(w)
        ? "Enter valid dimensions." : `Area = ${(l * w).toFixed(2)} units²`;
    }
  
    function calculateTriangleArea() {
      const b = parseFloat(document.getElementById("triBase").value);
      const h = parseFloat(document.getElementById("triHeight").value);
      document.getElementById("triangleResult").innerText = isNaN(b) || isNaN(h)
        ? "Enter valid values." : `Area = ${((b * h) / 2).toFixed(2)} units²`;
    }
  
    function calculateCircleArea() {
      const r = parseFloat(document.getElementById("circleRadius").value);
      document.getElementById("circleResult").innerText = isNaN(r)
        ? "Enter radius." : `Area = ${(Math.PI * r * r).toFixed(2)} units²`;
    }
  
    // ========================== UNIT CONVERTERS ==========================
  
    function convertWeight() {
      const value = parseFloat(document.getElementById("weightInput").value);
      const scale = document.getElementById("weightScale").value;
      const result = scale === "kg_lb" ? value * 2.20462 : value / 2.20462;
      document.getElementById("weightResult").innerText = `Converted: ${result.toFixed(2)}`;
    }
  
    function convertSpeed() {
      const value = parseFloat(document.getElementById("speedInput").value);
      const scale = document.getElementById("speedScale").value;
      const result = scale === "kph_mph" ? value * 0.621371 : value / 0.621371;
      document.getElementById("speedResult").innerText = `Converted: ${result.toFixed(2)}`;
    }
  
    // ========================== MISC CALCULATORS ==========================
  
    function calculatePercentage() {
      const part = parseFloat(document.getElementById("percPart").value);
      const whole = parseFloat(document.getElementById("percWhole").value);
      if (isNaN(part) || isNaN(whole) || whole === 0) {
        document.getElementById("percResult").innerText = "Enter valid values.";
        return;
      }
      document.getElementById("percResult").innerText = `Result: ${(part / whole * 100).toFixed(2)}%`;
    }
  
    function calculateEMI() {
      const P = parseFloat(document.getElementById("loanAmount").value);
      const R = parseFloat(document.getElementById("interestRate").value) / 1200;
      const N = parseInt(document.getElementById("loanTerm").value);
      if (isNaN(P) || isNaN(R) || isNaN(N)) {
        document.getElementById("loanResult").innerText = "Enter valid inputs.";
        return;
      }
      const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      document.getElementById("loanResult").innerText = `EMI = ₹${EMI.toFixed(2)}`;
    }
  
    function calculateDiscount() {
      const price = parseFloat(document.getElementById("originalPrice").value);
      const discount = parseFloat(document.getElementById("discountPercent").value);
      if (isNaN(price) || isNaN(discount)) {
        document.getElementById("discountResult").innerText = "Enter valid values.";
        return;
      }
      const final = price - (price * (discount / 100));
      document.getElementById("discountResult").innerText = `Final Price: ₹${final.toFixed(2)}`;
    }
  
    function convertBase() {
      const val = document.getElementById("baseInput").value.trim();
      const type = document.getElementById("baseType").value;
      let result = "";
      try {
        switch (type) {
          case "bin":
            result = `Decimal: ${parseInt(val, 2)} | Hex: ${parseInt(val, 2).toString(16).toUpperCase()}`;
            break;
          case "dec":
            result = `Binary: ${parseInt(val).toString(2)} | Hex: ${parseInt(val).toString(16).toUpperCase()}`;
            break;
          case "hex":
            result = `Decimal: ${parseInt(val, 16)} | Binary: ${parseInt(val, 16).toString(2)}`;
            break;
        }
      } catch {
        result = "Invalid input.";
      }
      document.getElementById("baseResult").innerText = result;
    }
  
    // ========================== ADVANCED CALCULATORS ==========================
  
    function calculateScientific() {
      const input = document.getElementById("sciCalcInput").value;
      try {
        const result = Function('"use strict";return (' + input.replace(/sin|cos|tan|log/g, m => {
          switch(m) {
            case "sin": return "Math.sin";
            case "cos": return "Math.cos";
            case "tan": return "Math.tan";
            case "log": return "Math.log10";
          }
        }) + ')')();
        document.getElementById("sciCalcResult").innerText = `Result: ${result}`;
      } catch {
        document.getElementById("sciCalcResult").innerText = "Invalid expression";
      }
    }
  
    function calculateFactorial() {
      const num = parseInt(document.getElementById("factorialInput").value);
      if (num < 0) {
        document.getElementById("factorialResult").innerText = "Invalid input";
        return;
      }
      let res = 1;
      for (let i = 2; i <= num; i++) res *= i;
      document.getElementById("factorialResult").innerText = `Factorial: ${res}`;
    }
  
    function calculateLcmHcf() {
      const nums = document.getElementById("lcmHcfInput").value.split(",").map(Number);
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const lcm = (a, b) => (a * b) / gcd(a, b);
      let resultGCD = nums[0], resultLCM = nums[0];
      for (let i = 1; i < nums.length; i++) {
        resultGCD = gcd(resultGCD, nums[i]);
        resultLCM = lcm(resultLCM, nums[i]);
      }
      document.getElementById("lcmHcfResult").innerText = `HCF: ${resultGCD}, LCM: ${resultLCM}`;
    }
  
    function solveQuadratic() {
      const a = parseFloat(document.getElementById("quadA").value);
      const b = parseFloat(document.getElementById("quadB").value);
      const c = parseFloat(document.getElementById("quadC").value);
      const d = b * b - 4 * a * c;
      if (d < 0) {
        document.getElementById("quadResult").innerText = "No Real Roots";
      } else {
        const root1 = (-b + Math.sqrt(d)) / (2 * a);
        const root2 = (-b - Math.sqrt(d)) / (2 * a);
        document.getElementById("quadResult").innerText = `Roots: ${root1.toFixed(2)}, ${root2.toFixed(2)}`;
      }
    }
  
    function convertToRoman() {
      let num = parseInt(document.getElementById("romanInput").value);
      if (num < 1 || num > 3999) {
        document.getElementById("romanResult").innerText = "Enter number 1 - 3999";
        return;
      }
      const map = [
        [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
        [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
        [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
      ];
      let roman = '';
      for (let [value, symbol] of map) {
        while (num >= value) {
          roman += symbol;
          num -= value;
        }
      }
      document.getElementById("romanResult").innerText = `Roman: ${roman}`;
    }
  
    function calculateExponentRoot() {
      const base = parseFloat(document.getElementById("baseNum").value);
      const exp = parseFloat(document.getElementById("expNum").value);
      const type = document.getElementById("expType").value;
      const result = type === "power" ? Math.pow(base, exp) : Math.pow(base, 1 / exp);
      document.getElementById("expResult").innerText = `Result: ${result}`;
    }
