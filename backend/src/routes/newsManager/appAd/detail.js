import React, { Component } from 'react';
import { Button, Card } from 'antd';
import { DetailForm } from './components';
import { browserHistory } from 'dva/router';

export default class Detail extends Component {
  render() {
    return (
      <div className="content-inner">
        <Card
          noHovering
          title="返回"
          extra={<Button onClick={() => browserHistory.goBack()}>返回</Button>}
        >
          <DetailForm
            id={this.props.params.id}
          />
        </Card>
      </div>
    );
  }
}
