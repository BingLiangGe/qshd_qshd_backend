/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React, { Component } from 'react';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '用户昵称', value: 'userNickname' },
    { name: '用户ID', value: 'userId' },
    { name: '订单编号', value: 'orderNos' },
];

export const workStatus = [//1：已领取  2:已使用 7 失效
    { name: '使用状态', value: '' },
    { name: '已领取', value: 1 },
    { name: '已使用', value: 2 },
    { name: '失效', value: 7 },
];

class DetailFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userNickname',
        };
    }

    render() {
        const { key } = this.state;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                    }}
                />
            </div>
            // <div style={styles.main}>
            //     <div style={styles.searchBox}>
            //         <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
            //             {options.map(o => <Option value={o.value}>{o.name}</Option>)}
            //         </Select>
            //         <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={(e) => { this.setState({ keyWord: keyInputChange(e, { int: this.state.key === "userId" }) }) }} />

            //         <div style={styles.dr}>
            //             <DateRange
            //                 defaultRange={[1, 7, 30, 0]}
            //                 value={dateRange}
            //                 onChange={range => this.setState({ dateRange: range })}
            //                 style={{ display: 'inline' }}
            //             />
            //         </div>

            //         {/* <div style={styles.dr}>
            //             <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
            //                 {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
            //             </Select>
            //         </div> */}

            //         <div style={styles.s}>
            //             <Button
            //                 type="primary"
            //                 style={styles.but}
            //                 onClick={this.search}
            //                 icon="search"
            //                 className="search"
            //             >搜索</Button>
            //             <Button onClick={this.reset} icon="sync">重置</Button>
            //         </div>
            //     </div>
            // </div>
        );
    }
}

export default DetailFilter;
