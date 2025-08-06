import { Component } from 'react';

interface Props {
  students: { id: number; name: string; age: number }[];
  onEdit: (student: { id: number; name: string; age: number }) => void;
  onDelete: (id: number) => void;
}

export default class StudentView extends Component<Props> {
  render() {
    return (
      <div className="space-y-2">
        {this.props.students.map((student) => (
          <div
            key={student.id}
            className="border p-4 rounded flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{student.name}</p>
              <p className="text-sm text-gray-500">{student.age} yosh</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => this.props.onEdit(student)}
                className="text-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => this.props.onDelete(student.id)}
                className="text-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
