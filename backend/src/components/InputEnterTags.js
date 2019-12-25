import React, { Component } from 'react'
import PropTypes from 'prop-types'
import {
    Tag, Input, Icon
} from 'antd'
import { TweenOneGroup } from 'rc-tween-one'
import classes from "./InputEnterTags.less"
import _ from "lodash"

class InputEnterTags extends Component {
    constructor(props) {
        super(props)
        this.state = {
            tags: [],
            inputValue: ''
        }
    }

    componentDidMount() {
        if (!_.isEqual(this.state.tags, this.props.tags)) {
            this.setState({
                tags: this.props.tags || []
            })
        }
    }

    handleClose = (removedTag) => {
        const { requestLoading, setTagsValue } = this.props
        const tags = this.state.tags.filter(tag => tag !== removedTag)
        if (requestLoading) return
        this.setState({ tags })
        setTagsValue && setTagsValue(tags)
    }

    handleInputChange = (e) => {
        const { regRules } = this.props
        const { inputValue } = this.state
        const tar = e.target.value
        this.setState({ inputValue: regRules ? regRules(tar) : tar }, () => {
            if (tar && tar.indexOf(";") !== -1) {
                this.setState({ inputValue: inputValue.split(",")[0] }, () => this.handleInputConfirm())
            }
        })
    }

    handleInputConfirm = () => {
        const { inputValue } = this.state
        const { setTagsValue, submitValidor } = this.props
        let { tags } = this.state
        if (inputValue && tags.indexOf(inputValue) === -1) {
            let newVal = inputValue
            if (submitValidor) {
                newVal = submitValidor(newVal)
            }
            if (newVal) {
                tags = [...tags, newVal]
            }

        }
        this.setState({
            tags,
            inputValue: ''
        })
        setTagsValue && setTagsValue(tags)
    }

    saveInputRef = input => this.input = input

    forMap = (tag) => {
        const tagElem = (
            <Tag
                closable
                onClose={(e) => {
                    e.preventDefault()
                    this.handleClose(tag)
                }}
            >
                {tag}
            </Tag>
        )
        return (
            <span key={tag} className={classes.tags_box} style={{ marginBottom: "5px" }}>
                {tagElem}
            </span>
        )
    }

    render() {
        const { tags, inputValue } = this.state
        const { requestLoading, placeholder } = this.props
        const tagChild = tags.map(this.forMap)
        return (
            <div>
                <div style={{ marginBottom: 10 }}>
                    <TweenOneGroup
                        enter={{
                            scale: 0.8, opacity: 0, type: 'from', duration: 100,
                            onComplete: (e) => {
                                e.target.style = ''
                            }
                        }}
                        leave={{ opacity: 0, width: 0, scale: 0, duration: 200 }}
                        appear={false}
                    >
                        {tagChild}
                    </TweenOneGroup>
                </div>

                <Input
                    disabled={requestLoading}
                    placeholder={placeholder || "请输入信息"}
                    ref={this.saveInputRef}
                    type="text"
                    style={{ width: "100%" }}
                    value={inputValue}
                    onChange={this.handleInputChange}
                    onBlur={this.handleInputConfirm}
                    onPressEnter={this.handleInputConfirm}
                />
            </div>
        )
    }
}

InputEnterTags.propTypes = {
    regRules: PropTypes.func,
    submitValidor: PropTypes.func,
    requestLoading: PropTypes.bool,
    placeholder: PropTypes.string
}

export default InputEnterTags