
import react from 'react';

import React, { Component } from 'react';

export class Birthday extends Component {
  render() {
    return (
      <div>
        <h2>Happy Birthday, {this.props.name}!</h2>
        <p>You are now {this.props.age} years old!</p>
      </div>
    );
  }
}