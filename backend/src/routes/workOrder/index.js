import React, { Component } from 'react';
import { connect } from 'dva';
import WorkOrderTable from './components/table';
import WorkOrderFilter from './components/filter';
import AddInfo from './components/addInfo';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';


@shouldComponentUpdate
class WorkOrder extends Component {

  select = selectedRowKeys => {
    this.props.dispatch({
      type: 'workOrder/querySuccess',
      payload: {
        selectedRowKeys
      }
    });
  }

  render() {
    const { workOrder, dispatch, location } = this.props;
    const { selectedRowKeys } = workOrder;

    return (
      <div className="content-inner">
        <WorkOrderFilter
          query={this.queryChange}
          keys={selectedRowKeys}
          dispatch={dispatch}
          location={location}
          exportTitle="workOrderExport"
        />
        <AddInfo location={location} />
        <WorkOrderTable
          select={this.select}
          selectedRowKeys={selectedRowKeys}
          location={location}
          exportTitle="workOrderExport"
        />
      </div>
    );
  }
}

export default connect(({ workOrder }) => ({ workOrder }))(WorkOrder);
