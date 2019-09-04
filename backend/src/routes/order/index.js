/**
 * 订单
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { dayToMoment } from '../../components/dateRange';

@shouldComponentUpdate
class Order extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                beginTime: dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss'),
                endTime: dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss')
            }
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    render() {
        // importKeyWord 用于判断是否被引入到其它模块
        const { importKeyWord, user: { permissions }, order, loading, dispatch } = this.props;
        const { queryData } = this.state;
        return (
            <div className={importKeyWord ? '' : 'content-inner'}>
                <Filter
                    order={order}
                    loading={loading}
                    dispatch={dispatch}
                    query={this.queryChange}
                    edit={this.edit}
                    importKeyWord={importKeyWord}
                    exportTitle="orderBaseExport"
                    permissions={permissions}
                />
                <Table
                    queryData={{ ...queryData, ...importKeyWord }}
                    loading={loading}
                    queryChange={this.queryChange}
                    dispatch={dispatch}
                    permissions={permissions}
                    order={order}
                    exportTitle="orderBaseExport"
                />
            </div>
        );
    }
}

export default connect(
    ({ order, loading, app }) => ({ order, loading, user: app.user })
)(Order);
