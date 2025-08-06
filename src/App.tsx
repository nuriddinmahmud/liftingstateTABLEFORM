import  { Component } from 'react';
import FormControl from './components/FormControl';
import StudentView from './components/StudentView';

interface Student {
  id: number;
  name: string;
  age: number;
}

interface AppState {
  students: Student[];
  editingStudent: Student | null;
}

export default class App extends Component<{}, AppState> {
  state: AppState = {
    students: [],
    editingStudent: null,
  };

  handleAddOrUpdateStudent = (student: Student) => {
    if (student.id === 0) {
      const newStudent = { ...student, id: Date.now() };
      this.setState({ students: [...this.state.students, newStudent] });
    } else {
      this.setState({
        students: this.state.students.map((s) =>
          s.id === student.id ? student : s
        ),
        editingStudent: null,
      });
    }
  };

  handleEditStudent = (student: Student) => {
    this.setState({ editingStudent: student });
  };

  handleDeleteStudent = (id: number) => {
    this.setState({ students: this.state.students.filter((s) => s.id !== id) });
  };

  render() {
    return (
      <div className="p-8 max-w-xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-center">Talabalar Ro'yxati</h1>
        <FormControl
          onSubmit={this.handleAddOrUpdateStudent}
          editingStudent={this.state.editingStudent}
        />
        <StudentView
          students={this.state.students}
          onEdit={this.handleEditStudent}
          onDelete={this.handleDeleteStudent}
        />
      </div>
    );
  }
}
