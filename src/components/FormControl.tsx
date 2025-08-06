import React, { Component } from 'react';

interface Props {
  onSubmit: (student: { id: number; name: string; age: number }) => void;
  editingStudent: { id: number; name: string; age: number } | null;
}

interface State {
  name: string;
  age: string;
  id: number;
}

export default class FormControl extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      name: '',
      age: '',
      id: 0,
    };
  }

  componentDidUpdate(prevProps: Props) {
    if (
      this.props.editingStudent &&
      prevProps.editingStudent !== this.props.editingStudent
    ) {
      const { name, age, id } = this.props.editingStudent;
      this.setState({ name, age: age.toString(), id });
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as any);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (this.state.name && this.state.age) {
      this.props.onSubmit({
        id: this.state.id,
        name: this.state.name,
        age: parseInt(this.state.age),
      });
      this.setState({ name: '', age: '', id: 0 });
    }
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Ism"
          value={this.state.name}
          onChange={this.handleChange}
          className="border p-2 w-full"
        />
        <input
          type="number"
          name="age"
          placeholder="Yosh"
          value={this.state.age}
          onChange={this.handleChange}
          className="border p-2 w-full"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {this.state.id === 0 ? 'Qo‘shish' : 'Yangilash'}
        </button>
      </form>
    );
  }
}
