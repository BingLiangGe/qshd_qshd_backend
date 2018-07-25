import React, { Component } from 'react';
import { DetailForm } from './components';

export default class Detail extends Component {
  render() {
    return (
      <div className="content-inner">
        <DetailForm
          id={this.props.params.id}
        />
      </div>
    );
  }
}
