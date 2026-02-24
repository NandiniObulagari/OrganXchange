document.getElementById('doctor-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    fetch('/submit_report', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `<p>${data.message}</p><a href="${data.certificate_url}" download>Download Certificate</a>`;
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerHTML = 'An error occurred while submitting the report.';
    });
});

// Select All functionality
document.getElementById('selectAll').addEventListener('click', function() {
    let checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(function(checkbox) {
        checkbox.checked = true; // Checks all checkboxes
    });
});

// Select All functionality
document.getElementById('selectAll').addEventListener('click', function() {
    let checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(function(checkbox) {
        checkbox.checked = true; // Checks all checkboxes
    });
});

// Select None functionality
document.getElementById('selectNone').addEventListener('click', function() {
    let checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(function(checkbox) {
        checkbox.checked = false; // Unchecks all checkboxes
    });
});
document.getElementById('doctor-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    // Get values from the form
    let doctorId = document.getElementById('doctor_id').value;
    let userId = document.getElementById('user_id').value;
    let remark = document.getElementById('remark').value;
    let selectedOrgans = document.querySelectorAll('input[name="organ"]:checked');

    // Check if Doctor ID, User ID, and Remark are filled
    if (!doctorId || !userId || !remark) {
        alert("Please fill in all the required fields (Doctor ID, User ID, and Remark).");
        return; // Stop the form submission if any required field is missing
    }

    // Check if at least one organ is selected
    if (selectedOrgans.length === 0) {
        alert("Please select at least one organ.");
        return; // Stop the form submission if no organ is selected
    }

    // Simulate a real form submission with a possible error
    let submissionError = false; // Change this to `true` to simulate an error

    // Only display the error alert if there is an issue during submission
    if (submissionError) {
        alert("An error occurred while submitting the report. Please try again.");
    } else {
        // Simulate successful form submission
        alert("Report submitted successfully.");

        // Redirect to homepage
        window.location.href = "/homepage.html";  // Redirect to the homepage
    }
});
document.getElementById('doctor-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    fetch('submit_report.php', { // Ensure this points to your PHP file
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `<p>${data.message}</p><a href="${data.certificate_url}" download>Download Certificate</a>`;
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerHTML = 'An error occurred while submitting the report.';
    });
});

