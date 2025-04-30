try {
  const response = await fetch('/api/userregister', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json', // Specify the content type
    },
    body: JSON.stringify(dataToSend), // Serialize the data to JSON
  });

  const result = await response.json();
  if (result.success) {
    router.push('/Register/Religion');
    toast.success('Form submitted successfully!');
  } else {
    toast.error('Failed to submit the form.');
  }
} catch (error) {
  console.error('Error submitting form:', error);
  toast.error('An error occurred while submitting the form.');
}
