/**
 * 反馈表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import moment from 'moment';
import _ from 'lodash';
import getPagination from '../../components/pagination';
import { tableScrollWidth } from "@/configs/config"

const columns = [
    {
        title: '序号',
        dataIndex: 'index',
        width: 70,
    },
    {
        title: '用户呢称',
        dataIndex: 'nickName',
        key: 'nickName',
    },
    {
        title: '用户头像',
        dataIndex: 'avatar',
        render: (t) => <span><img style={{ width: '30px' }} src={t} /></span>,
        key: 'avatar',
        width: 120
    },
    {
        title: '联系电话',
        dataIndex: 'mobile',
        key: 'mobile'
    },
    {
        title: '内容',
        dataIndex: 'content',
        key: 'content',
    },
    {
        title: '图片数',
        dataIndex: 'pictureNum',
        key: 'pictureNum'
    },
    {
        title: '反馈时间',
        render: (text) => {
            return moment(text.ctime).format('YYYY-MM-DD HH:mm:ss');
        },
        key: 'ctime'
    },
    {
        title: '操作',
        key: 'opt'
    }
];

class FeedbackTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            current: 1,
            size: 20,
        };
        this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
    }

    componentWillMount() {
        this.query();
    }

    componentWillReceiveProps(nextProps) {
        if (!_.isEqual(nextProps.queryData, this.props.queryData)) {
            this.setState({ current: 1 });
        }
    }
    componentDidUpdate(prevProps, prevState) {
        const { current, size } = this.state;
        const { queryData } = this.props;
        if (!_.isEqual(prevProps.queryData, queryData) || current !== prevState.current || size !== prevState.size) {
            this.query();
        }
    }

    query() {
        const { dispatch, queryData } = this.props;
        const { current, size } = this.state;
        dispatch({
            type: 'feedback/query',
            payload: { current, size, query: queryData }
        });
    }

    pageChange = current => {
        this.setState({ current });
    }
    pageSizeChange = (current, size) => {
        this.setState({ current: 1, size });
    }
    renderOpt = (text, record) => {
        return <Link to={`feedback/${record.id}/${record.isMobile}`}>详情</Link>;
    }

    render() {
        const { feedback, loading } = this.props;
        const { list, pagination: { current, total } } = feedback;
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(this.columns.length)}
                    dataSource={list}
                    columns={this.columns}
                    pagination={getPagination({
                        total,
                        current,
                        onChange: this.pageChange,
                        onShowSizeChange: this.pageSizeChange,
                    })}
                    loading={loading.effects['feedback/query']}
                    rowKey="id"
                />
            </div>
        );
    }
}

FeedbackTable.propTypes = {

};

export default connect(
    ({ feedback, loading }) => ({ feedback, loading })
)(FeedbackTable);

