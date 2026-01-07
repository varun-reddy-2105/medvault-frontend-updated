import Card from "../../components/ui/Card";

export default function PatientProfile() {
  return (
    <Card className="p-6 max-w-xl">
      <h2 className="text-xl font-semibold mb-4">My Profile</h2>

      <p><strong>Name:</strong> John Patient</p>
      <p><strong>Email:</strong> patient@test.com</p>
      <p><strong>Phone:</strong> +91 98765 43210</p>

      <button className="btn-primary mt-4">
        Edit Profile
      </button>
    </Card>
  );
}
