export async function getCourses() {
  const response = await fetch('https://api.codingthailand.com/api/course');
  const courseResponse = await response.json();
  return courseResponse.data;
}
