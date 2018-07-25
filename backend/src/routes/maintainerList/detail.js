import React, { Component } from 'react';
import { DetailForm, BindDeviceTable } from './components';

export default class Detail extends Component {
  render() {
    return (
      <div className="content-inner">
        <DetailForm
          id={this.props.params.id}
        />
        {/* <BindDeviceTable /> */}
      </div>
    );
  }
}
