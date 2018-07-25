import React, { Component } from 'react';
import { connect } from 'dva';
import { Card, Button } from 'antd';
import { browserHistory } from 'dva/router';
import { columns } from './components/table';
import { DetailForm } from './components';


const sty = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: 20,
  },
  col: {
    flex: '0 0 25%',
    height: 80,
  },
  title: {
    color: '#108ee9',
  }
};

@connect(({ abnormalOrder }) => ({ abnormalOrder }))
export default class Detail extends Component {

  goBack = () => {
    browserHistory.goBack();
  }

  render() {
    const { abnormalOrder: { detailItem } } = this.props;
    return (
      <div className="content-inner">
        <DetailForm
          id={this.props.params.id}
        />
      </div>
    );
  }
}
