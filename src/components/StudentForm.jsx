export default function StudentForm({ setStudent }) {
    return (
        <input
            type="text"
            placeholder="Enter Student Name"
            onChange={(e) => setStudent(e.target.value)}
        />
    );
}
