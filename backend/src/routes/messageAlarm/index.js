import React, { Component } from 'react';
import { connect } from 'dva';
import Table from './table';
import Filter from './filter';
import Detail from './detail';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';


@shouldComponentUpdate
class MessageAlarm extends Component {
  state = {
    queryData: {

    }
  };

  queryChange = queryData => {
    this.setState({ queryData });
  }

  selectKeys = (keys) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'messageAlarm/querySuccess',
      payload: { selectedRowKeys: keys }
    });
  }

  render() {
    const { dispatch, messageAlarm: { selectedRowKeys } } = this.props;
    const { queryData } = this.state;

    return (
      <div className="content-inner">
        <Detail />
        <Filter
          query={this.queryChange}
          dispatch={dispatch}
          keys={selectedRowKeys}
        />
        <Table
          query={queryData}
          select={this.selectKeys}
        />
      </div>
    );
  }
}

export default connect(({ messageAlarm }) => ({ messageAlarm }))(MessageAlarm);
