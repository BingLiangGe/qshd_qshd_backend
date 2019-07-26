/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Input, Select, message } from 'antd';
import { query } from '../../services/cardCoupons';
import { isSuccess } from '../../configs/error';
import Delivery from './delivery';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0'
    },
    select: {
        width: '12em'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em',
        height: '2em'
    }
};

const statusOptions = [
    { name: '选择卡劵类型', value: '' },
    { name: '折扣卷', value: 'DISCOUNT' },
    { name: '代金券', value: 'CASH' },
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            title: '',
            cardType: '',
        };
    }

    getQueryData() {
        const { title, cardType } = this.state;
        return { title, cardType };
    }

    search = (v) => {
        // 收集参数，调用上层
        const queryData = this.getQueryData();
        if (v) queryData.reflesh = Math.random();
        this.props.query(queryData);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            title: '',
            cardType: '',
        }, this.search);
    }

    delivery = async () => {
        const res = await query({
            current: 1, size: 1000,
            query: {
                dispatched: false,
            }
        });
        if (isSuccess(res)) {
            const list = res.data.records;
            if (!list.length) {
                message.warning('没有未投放的卡劵');
                return;
            }
            this.setState({ undispatchCardList: list })
            const { dispatch } = this.props;
            dispatch({ type: 'cardCoupons/showModal' });
        }
    }

    render() {
        const { cardType, title, undispatchCardList = { undispatchCardList } } = this.state;
        return (
            <div style={styles.main}>
                <div>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={title} onChange={(e) => this.setState({ title: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />
                    <Select style={styles.select} value={cardType} onChange={(cardType) => this.setState({ cardType })}>
                        {statusOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                    <div style={styles.rd}>
                        <Delivery undispatchCardList={undispatchCardList} />
                        <div style={styles.s}>
                            <Button
                                style={styles.but}
                                icon="export"
                                className="opt-but"
                                onClick={this.delivery}
                            >
                                投放
                </Button>
                            <Button onClick={this.props.sync} icon="cloud-download-o" className="opt-but">同步</Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Filter;
